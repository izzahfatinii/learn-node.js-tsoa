import { ResourceController } from '../../../controllers/v1/ResourceController';
import { resourceService } from '../../../services/resourceService';

jest.mock('../../../services/resourceService');

describe('ResourceController V1', () => {
  let controller: ResourceController;

  beforeEach(() => {
    controller = new ResourceController();
    jest.clearAllMocks();
  });

  test('getAll should return all resources', async () => {
    const mockResources = [{ id: 1, name: 'Resource 1' }];
    (resourceService.getAll as jest.Mock).mockResolvedValue(mockResources);

    const result = await controller.getAll();
    expect(result).toEqual(mockResources);
    expect(resourceService.getAll).toHaveBeenCalledTimes(1);
  });

  test('getOne should return a single resource', async () => {
    const mockResource = { id: 1, name: 'Resource 1' };
    (resourceService.getOne as jest.Mock).mockResolvedValue(mockResource);

    const result = await controller.getOne(1);
    expect(result).toEqual(mockResource);
    expect(resourceService.getOne).toHaveBeenCalledWith(1);
  });

  test('getOne should throw an error if resource not found', async () => {
    (resourceService.getOne as jest.Mock).mockResolvedValue(null);

    await expect(controller.getOne(1)).rejects.toThrow('Resource not found');
  });

  test('create should return a new resource', async () => {
    const newResource = { name: 'New Resource' };
    const createdResource = { id: 1, ...newResource };
    (resourceService.create as jest.Mock).mockResolvedValue(createdResource);

    const result = await controller.create({
      name: 'New Resource',
      description: 'Test description',
    });
    expect(result).toEqual(createdResource);
    expect(resourceService.create).toHaveBeenCalledWith({
      name: 'New Resource',
      description: 'Test description',
    });
  });

  test('update should return an updated resource', async () => {
    const updateData = { name: 'Updated Resource' };
    const updatedResource = { id: 1, ...updateData };
    (resourceService.update as jest.Mock).mockResolvedValue(updatedResource);

    const result = await controller.update(1, updateData);
    expect(result).toEqual(updatedResource);
    expect(resourceService.update).toHaveBeenCalledWith(1, updateData);
  });

  test('update should throw an error if resource not found', async () => {
    (resourceService.update as jest.Mock).mockResolvedValue(null);

    await expect(controller.update(1, { name: 'Updated Resource' })).rejects.toThrow(
      'Resource not found',
    );
  });

  test('delete should not throw an error if resource is deleted', async () => {
    (resourceService.delete as jest.Mock).mockResolvedValue(true);

    await expect(controller.delete(1)).resolves.not.toThrow();
    expect(resourceService.delete).toHaveBeenCalledWith(1);
  });

  test('delete should throw an error if resource not found', async () => {
    (resourceService.delete as jest.Mock).mockResolvedValue(false);

    await expect(controller.delete(1)).rejects.toThrow('Resource not found');
  });
});
